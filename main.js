let bookmarks = [];

function isValidURL(url) {
    const pattern = /^(https?:\/\/)([\w.-]+)\.[a-z]{2,}(\S*)?$/i;
    return pattern.test(url);
}

function isUniqueName(name) {
    return !bookmarks.some(b => b.name.toLowerCase() === name.toLowerCase());
}

function addBookmark() {
    const nameInput = document.getElementById("bookmarkName");
    const urlInput = document.getElementById("bookmarkURL");
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();

    if (!name || !url) {
        Swal.fire("Fields Required", "Please fill in both fields.", "warning");
        return;
    }

    if (!isValidURL(url)) {
        Swal.fire({
            icon: "error",
            title: "Invalid URL",
            html: "Make sure the URL starts with <b>https://</b> or <b>http://</b> and is valid.",
        });
        return;
    }

    if (!isUniqueName(name)) {
        Swal.fire("Duplicate Name", "Bookmark name already exists.", "warning");
        return;
    }

    bookmarks.push({ name, url });
    nameInput.value = "";
    urlInput.value = "";
    displayBookmarks();
}

function displayBookmarks() {
    const tableBody = document.getElementById("bookmarkTableBody");
    tableBody.innerHTML = "";

    bookmarks.forEach((bookmark, index) => {
        tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td>
          <a href="${bookmark.url}" target="_blank" class="btn btn-light text-white btn-sm" style="background-color:#9CCC65;">
            <i class="fa-solid fa-eye me-1"></i> Visit
          </a>
        </td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteBookmark(${index})">
            <i class="fa-solid fa-trash me-1"></i> Delete
          </button>
        </td>
      </tr>
    `;
    });
}


function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    displayBookmarks();
}
