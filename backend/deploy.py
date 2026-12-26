import os
import shutil
import zipfile
import subprocess


def _safe_remove(path: str) -> None:
    """Remove path; if host lacks permission (e.g. root-owned from Docker), delete via Docker."""
    if not os.path.exists(path):
        return
    cwd = os.path.abspath(os.getcwd())
    abs_path = os.path.abspath(path)
    if abs_path != cwd and not abs_path.startswith(cwd + os.sep):
        raise ValueError(f"Refusing to remove path outside cwd: {path}")
    try:
        if os.path.isdir(path):
            shutil.rmtree(path)
        else:
            os.remove(path)
    except OSError:
        inner = os.path.relpath(abs_path, cwd).replace("\\", "/")
        subprocess.run(
            [
                "docker",
                "run",
                "--rm",
                "-v",
                f"{cwd}:/d",
                "--entrypoint",
                "rm",
                "public.ecr.aws/lambda/python:3.12",
                "-rf",
                f"/d/{inner}",
            ],
            check=True,
        )


def main():
    print("Creating Lambda deployment package...")

    _safe_remove("lambda-package")
    _safe_remove("lambda-deployment.zip")

    os.makedirs("lambda-package")

    print("Installing dependencies for Lambda runtime...")

    uid = os.getuid()
    gid = os.getgid()
    pip_and_fix_owner = (
        "pip install --default-timeout=120 --upgrade --target /var/task/lambda-package "
        "-r /var/task/requirements.txt --only-binary=:all: && "
        f"chown -R {uid}:{gid} /var/task/lambda-package"
    )

    subprocess.run(
        [
            "docker",
            "run",
            "--rm",
            "-v",
            f"{os.getcwd()}:/var/task",
            "--platform",
            "linux/amd64",  # Force x86_64 architecture
            "--entrypoint",
            "",
            "public.ecr.aws/lambda/python:3.12",
            "/bin/sh",
            "-c",
            pip_and_fix_owner,
        ],
        check=True,
    )

    print("Copying application files...")
    for file in ["server.py", "lambda_handler.py", "context.py", "resources.py"]:
        if os.path.exists(file):
            shutil.copy2(file, "lambda-package/")

    if os.path.exists("data"):
        dst_data = os.path.join("lambda-package", "data")
        if os.path.exists(dst_data):
            shutil.rmtree(dst_data)
        shutil.copytree("data", dst_data)

    print("Creating zip file...")
    with zipfile.ZipFile("lambda-deployment.zip", "w", zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk("lambda-package"):
            for file in files:
                file_path = os.path.join(root, file)
                arcname = os.path.relpath(file_path, "lambda-package")
                zipf.write(file_path, arcname)

    size_mb = os.path.getsize("lambda-deployment.zip") / (1024 * 1024)
    print(f"✓ Created lambda-deployment.zip ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
