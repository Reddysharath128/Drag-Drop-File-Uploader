const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const fileList = document.getElementById("file-list");

browseBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => handleFiles(fileInput.files));

["dragenter", "dragover"].forEach(eventName => {
  dropArea.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach(eventName => {
  dropArea.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");
  });
});

dropArea.addEventListener("drop", (e) => {
  const files = e.dataTransfer.files;
  handleFiles(files);
});

function handleFiles(files) {
  fileList.innerHTML = "";

  [...files].forEach(file => {
    const div = document.createElement("div");
    div.className = "file-item";
    div.textContent = `${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
    fileList.appendChild(div);
  });
}
