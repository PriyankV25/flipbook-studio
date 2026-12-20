let bookWidth = 900;
let bookHeight = 580;

$(document).ready(function () {

  const book = $("#flipbook");

  let pages = [
    '<h2>Welcome to my gallery</h2><p>Start writing your book here.</p>',
    '<h2>Charmander</h2><img src="images/img-1.png"><p>A fire-type Pokemon.</p>',
    '<h2>Arbok</h2><img src="images/img-2.png"><p>A mysterious Pokemon.</p>',
    '<h2>Pikachu</h2><img src="images/img-3.png"><p>An electric Pokemon.</p>',
    '<h2>Mew</h2><img src="images/img-4.png"><p>A rare Pokemon.</p>',
    '<h2>Darkrai</h2><img src="images/img-5.png"><p>A shadow Pokemon.</p>'
  ];

  let currentPage = 1;
  let lastRange = null;
  let rebuilding = false;

  const saved = localStorage.getItem("my-flipbook");

  if (saved) {
    try {
      const data = JSON.parse(saved);
      pages = data.pages || pages;
      $("#bookTitle").val(data.title || "My Book");
    } catch (e) {
      console.warn("Could not load saved book.");
    }
  }

  function getTitle() {
    return $("#bookTitle").val().trim() || "My Book";
  }

  function saveBook() {
    const data = {
      title: getTitle(),
      pages: pages
    };

    try {
      localStorage.setItem("my-flipbook", JSON.stringify(data));
      $("#saveStatus").text("Saved");
    } catch (e) {
      $("#saveStatus").text("Storage full");
    }
  }

  function capturePages() {
    book.find(".page-content").each(function () {
      const index = Number($(this).attr("data-page-index"));

      if (Number.isInteger(index) && index >= 0) {
        pages[index] = $(this).html();
      }
    });
  }

  function makePage(content, index) {
    const page = $("<div>").addClass("page");

    const editable = $("<div>")
      .addClass("page-content")
      .attr("contenteditable", "true")
      .attr("spellcheck", "true")
      .attr("data-page-index", index)
      .html(content);

    const number = $("<div>")
      .addClass("page-number")
      .text(index + 1);

    page.append(editable, number);

    return page;
  }

  // function makeCover() {
  //   const cover = $("<div>").addClass("page hard");

  //   cover.html(`
  //     <div class="cover-content">
  //       <h1 id="coverTitle"></h1>
  //       <p>Created with Flipbook Studio</p>
  //     </div>
  //   `);

  //   cover.find("#coverTitle").text(getTitle());

  //   return cover;
  // }


  function makeCover() {
    const cover = $("<div>").addClass("page hard front-cover");

    cover.html(`
      <div class="cover-content">
        <div class="cover-label">PERSONAL COLLECTION</div>

        <div class="cover-decoration">✦</div>

        <h1 id="coverTitle"></h1>

        <div class="cover-line"></div>


        <div class="cover-bottom">EST. 2026</div>
      </div>
    `);

    cover.find("#coverTitle").text(getTitle());

    return cover;
}

  function makeBackCover() {
    const cover = $("<div>").addClass("page hard");

    cover.html(`
      <div class="cover-content">
        <h1>The End</h1>
        <p>${escapeHtml(getTitle())}</p>
      </div>
    `);

    return cover;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  
function isBookReady() {
  try {
    return book.turn("is");
  } catch (error) {
    return false;
  }
}

// function updateControls() {

//   if (!isBookReady()) return;

//   const total = book.turn("pages");

//   currentPage = book.turn("page");

//   const isOpen = currentPage > 1;

//   $("#editorControls").toggleClass("visible", isOpen);
//   $("#bookToolbar").toggleClass("visible", isOpen);

//   $("#pageIndicator").text(
//     currentPage === 1
//       ? "Book closed"
//       : currentPage === total
//         ? "Back cover"
//         : "Page " + Math.max(1, Math.ceil((currentPage - 1) / 2))
//   );
// }

// function updateControls() {
//   if (!isBookReady()) return;

//   const total = book.turn("pages");
//   currentPage = book.turn("page");

//   const isOpen = currentPage > 1;

//   // Center the cover when closed; center the spread when open
//   $(".book-stage").toggleClass("book-closed", !isOpen);

//   $("#editorControls").toggleClass("visible", isOpen);
//   $("#bookToolbar").toggleClass("visible", isOpen);

//   $("#pageIndicator").text(
//     currentPage === 1
//       ? "Book closed"
//       : currentPage === total
//         ? "Back cover"
//         : "Page " + Math.max(1, Math.ceil((currentPage - 1) / 2))
//   );
// }


function updateControls() {
  if (!isBookReady()) return;

  const total = book.turn("pages");
  currentPage = book.turn("page");

  const isOpen = currentPage > 1;

  const dimensions = window.flipbookDimensions;

  if (dimensions) {
    const newWidth = isOpen
      ? dimensions.doubleWidth
      : dimensions.singleWidth;

    // Change display mode
    book.turn("display", isOpen ? "double" : "single");

    // Change actual book dimensions
    book.turn("size", newWidth, dimensions.height);
  }

  $("#editorControls").toggleClass("visible", isOpen);
  $("#bookToolbar").toggleClass("visible", isOpen);

  $("#pageIndicator").text(
    currentPage === 1
      ? "Book closed"
      : currentPage === total
        ? "Back cover"
        : "Page " + Math.max(1, Math.ceil((currentPage - 1) / 2))
  );
}



function rebuildBook() {
  if (rebuilding) return;

  rebuilding = true;

  if (isBookReady()) {
    try {
      currentPage = book.turn("page");
      book.turn("destroy");
    } catch (e) {
      console.warn(e);
    }
  }

  book.empty();

  book.append(makeCover());

  pages.forEach(function (content, index) {
    book.append(makePage(content, index));
  });

  book.append(makeBackCover());

  // Full opened-book dimensions
  const width = Math.min(900, window.innerWidth - 40);
  const height = Math.min(580, Math.round(width * 0.644));

  const singleWidth = width / 2;

  // Start with the closed-cover dimensions
  book.css({
    width: singleWidth + "px",
    height: height + "px"
  });

  try {
    book.turn({
      width: singleWidth,
      height: height,
      display: "single",
      autoCenter: true,
      gradients: true,
      elevation: 50,
      acceleration: true
    });

    const total = book.turn("pages");

    currentPage = Math.min(
      Math.max(1, currentPage),
      total
    );

    book.turn("page", currentPage);

    book.off("turned.flipbook").on(
      "turned.flipbook",
      updateControls
    );

    // Store dimensions for updateControls()
    window.flipbookDimensions = {
      singleWidth: singleWidth,
      doubleWidth: width,
      height: height
    };

    updateControls();

  } catch (error) {
    console.error("Turn.js initialization error:", error);
  }

  rebuilding = false;
}

  
  // Remember the selected text when clicking the toolbar.
  function rememberSelection() {
    const selection = window.getSelection();

    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);

      if (
        $(range.commonAncestorContainer)
          .closest(".page-content").length ||
        $(range.commonAncestorContainer.parentElement)
          .closest(".page-content").length
      ) {
        lastRange = range.cloneRange();
      }
    }
  }

  document.addEventListener("selectionchange", rememberSelection);

  function restoreSelection() {
    if (!lastRange) return;

    const selection = window.getSelection();

    selection.removeAllRanges();
    selection.addRange(lastRange);
  }

  function format(command, value = null) {
    restoreSelection();

    document.execCommand(command, false, value);

    rememberSelection();
    capturePages();
    saveBook();
  }

  // Formatting toolbar
  $("#editorControls").on("mousedown", "button, select, input", function (e) {
    if (e.target.tagName === "BUTTON") {
      e.preventDefault();
    }
  });

  $("#editorControls").on("click", "[data-command]", function () {
    format($(this).data("command"));
  });

  $("#fontName").on("change", function () {
    format("fontName", this.value);
  });

  $("#fontSize").on("change", function () {
    format("fontSize", this.value);
  });

  $("#textColor").on("input", function () {
    format("foreColor", this.value);
  });

  $("#blockFormat").on("change", function () {
    format("formatBlock", this.value);
  });

  $("#linkBtn").on("click", function () {
    const url = prompt("Enter the link URL:");

    if (url) {
      format("createLink", url);
    }
  });

  // Direct editing inside book pages
  book.on("input", ".page-content", function () {
    const index = Number($(this).attr("data-page-index"));

    pages[index] = $(this).html();

    saveBook();
  });

  // Upload image
  $("#imageBtn").on("click", function () {
    $("#imageInput").click();
  });

  $("#imageInput").on("change", function () {
    const file = this.files[0];

    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();

    reader.onload = function () {
      restoreSelection();

      document.execCommand(
        "insertImage",
        false,
        reader.result
      );

      capturePages();
      saveBook();
    };

    reader.readAsDataURL(file);
    this.value = "";
  });

  // Paste copied images using Ctrl+V
  book.on("paste", ".page-content", function (e) {
    const clipboard = e.originalEvent.clipboardData;

    if (!clipboard) return;

    const items = clipboard.items;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        e.preventDefault();

        const file = items[i].getAsFile();
        const reader = new FileReader();

        reader.onload = function () {
          document.execCommand(
            "insertImage",
            false,
            reader.result
          );

          capturePages();
          saveBook();
        };

        reader.readAsDataURL(file);
        break;
      }
    }
  });

  // Add new page
  $("#addPageBtn").on("click", function () {
    capturePages();

    pages.push("<h2>New page</h2><p>Start writing here...</p>");

    currentPage = Math.max(2, currentPage);

    rebuildBook();
    saveBook();

    const lastPage = book.find(".page-content").last();

    if (lastPage.length) {
      lastPage.trigger("focus");
    }
  });

  // Remove the current editable page
  $("#removePageBtn").on("click", function () {
    if (pages.length <= 1) {
      alert("Your book must contain at least one page.");
      return;
    }

    const visiblePage = book.find(".page-content").filter(function () {
      return $(this).is(":focus");
    });

    let index = visiblePage.length
      ? Number(visiblePage.attr("data-page-index"))
      : Math.min(
          Math.max(0, Math.floor((currentPage - 2) / 2)),
          pages.length - 1
        );

    if (!confirm("Remove this page?")) return;

    capturePages();
    pages.splice(index, 1);

    rebuildBook();
    saveBook();
  });

  // Close book
  $("#closeBookBtn").on("click", function () {
    if (isBookReady()) {
      book.turn("page", 1);
      updateControls();
    }
  });

  // Page navigation
  $("#prevBtn").on("click", function () {
    if (isBookReady()) book.turn("previous");
  });

  $("#nextBtn").on("click", function () {
    if (isBookReady()) book.turn("next");
  });


    // Keyboard navigation: Left and Right arrow keys
  $(document).on("keydown", function (event) {

    // Ignore arrow keys while editing text or using input fields
    if (
      $(event.target).is(
        "input, textarea, select, [contenteditable='true']"
      )
    ) {
      return;
    }

    if (!isBookReady()) return;

    const page = book.turn("page");
    const total = book.turn("pages");

    // Right arrow: Open book or turn to next page
    if (event.key === "ArrowRight") {
      event.preventDefault();

      if (page < total) {
        book.turn("next");
      }
    }

    // Left arrow: Previous page or close book
    if (event.key === "ArrowLeft") {
      event.preventDefault();

      if (page > 1) {
        book.turn("previous");
      }
    }

  });


  // Update title
  $("#bookTitle").on("input", function () {
    capturePages();

    const title = getTitle();

    $("#coverTitle").text(title);

    saveBook();
  });

  $("#saveBtn").on("click", saveBook);

  // Export the document
  $("#exportBtn").on("click", function () {
    capturePages();

    const title = getTitle();

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${escapeHtml(title)}</title>
        <style>
          body { background:#eee; font-family:Georgia,serif; }
          .page {
            width:450px;
            height:580px;
            margin:20px auto;
            padding:35px;
            box-sizing:border-box;
            background:white;
            position:relative;
            page-break-after:always;
          }
          img { max-width:100%; }
          footer {
            position:absolute;
            bottom:8px;
            left:0;
            right:0;
            text-align:center;
            font:7px Arial;
            color:#aaa;
          }
          @media print {
            body { background:white; }
            .page { margin:0; }
          }
        </style>
      </head>
      <body>
        <h1 style="text-align:center">${escapeHtml(title)}</h1>
        ${pages.map((content, i) => `
          <section class="page">
            ${content}
            <footer>${i + 1}</footer>
          </section>
        `).join("")}
      </body>
      </html>
    `;

    const blob = new Blob([html], {
      type: "text/html"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = title.replace(/[^a-z0-9]/gi, "_") + ".html";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Rebuild on screen resize
  let resizeTimer;

  $(window).on("resize", function () {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      capturePages();
      rebuildBook();
    }, 300);
  });

  rebuildBook();

});


