# 📖 Flipbook Studio

**Create, customize, edit, and export your own digital flipbooks.**

Flipbook Studio is a browser-based digital book editor that transforms ordinary web pages into an interactive flipbook experience. Users can create books, customize their content, format text, insert images, navigate through pages with realistic page-turning effects, save their work locally, and export their creations as standalone HTML documents.

Built using HTML, CSS, JavaScript, jQuery, and Turn.js, the project combines a simple content-editing interface with an interactive book-viewing experience.

---

## ✨ Features

### 📚 Interactive Flipbook Experience
- Realistic page-turning animations powered by Turn.js.
- Interactive front and back covers.
- Single-page cover view and double-page reading view.
- Navigate through pages using buttons or keyboard arrow keys.
- Automatic book layout adjustment based on screen size.
- Centered book presentation with a visible page spine.

### ✍️ Rich Text Editor
Edit the content of your book directly on its pages.

Supported formatting options:

- Bold, italic, underline, and strikethrough.
- Multiple font families.
- Adjustable font sizes.
- Custom text colors.
- Left, center, and right text alignment.
- Ordered and unordered lists.
- Paragraphs, headings, and blockquotes.
- Hyperlink insertion.

### 🖼️ Image Management
- Upload images from your computer.
- Insert images directly into book pages.
- Paste copied images using `Ctrl + V`.
- Display images within the page content.

### 📄 Page Management
- Add new pages dynamically.
- Remove existing pages.
- Edit page content directly.
- Display page numbers.
- Basic automatic overflow handling to move overflowing content blocks to subsequent pages.

### 💾 Save and Export
- Save book title and page content in browser Local Storage.
- Automatically save changes while editing.
- Display save status.
- Export the book as a standalone HTML document.
- Open exported books in a browser or print them.

### ⌨️ Keyboard Navigation

| Key | Action |
|---|---|
| `→` Right Arrow | Open book / Next page |
| `←` Left Arrow | Previous page / Close book |
| `Ctrl + V` | Paste copied images |

Arrow-key navigation is disabled while typing in editable pages or using input fields.

### 🎨 Customizable Design
- Premium navy-blue front cover.
- Gold decorative cover elements.
- Dynamic book title displayed on the cover.
- Dark workspace background.
- Soft ivory-colored reading pages.
- Responsive book layout.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and interface |
| CSS3 | Styling, responsive layout, and cover design |
| JavaScript | Application logic and functionality |
| jQuery | DOM manipulation and event handling |
| Turn.js | Interactive page-turning animation |
| Browser Local Storage | Saving book data locally |
| File API | Reading uploaded images |
| Blob API | Generating downloadable HTML exports |

### Technology Overview

**HTML5**

Provides the structure of the application, including the navigation toolbar, editing controls, workspace, and flipbook container.

**CSS3**

Controls the visual appearance of the application, including page dimensions, book covers, colors, typography, layout, and responsive behavior.

**JavaScript**

Handles the core functionality, including page creation, editing, saving, exporting, navigation, and dynamic updates.

**jQuery**

Simplifies DOM operations, event listeners, content manipulation, and interaction with the flipbook.

**Turn.js**

Provides the page-turning effect and manages book navigation, page display modes, and page transitions.

---

## 📂 Project Structure

The project uses a simple frontend structure:

```text
flipbook-studio/
│
├── index.html
├── style.css
├── app.js
├── jquery.js
├── turn.js
│
└── images/
    ├── img-1.png
    ├── img-2.png
    ├── img-3.png
    ├── img-4.png
    └── img-5.png
```

| File / Folder | Description |
|---|---|
| `index.html` | Main application interface |
| `style.css` | Application styling and page design |
| `app.js` | Main application logic |
| `jquery.js` | jQuery library |
| `turn.js` | Turn.js page-flipping library |
| `images/` | Images used in the sample book |

---

## 🚀 Getting Started

Follow these instructions to run Flipbook Studio locally.

### Prerequisites

You need:

- A computer running Windows, macOS, or Linux.
- A modern web browser such as Chrome, Firefox, or Edge.
- A code editor such as Visual Studio Code.
- The project source files.

No Node.js installation or backend server is required for the basic version.

### 1. Clone the Repository

Open your terminal or Git Bash:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd flipbook-studio
```

Replace `YOUR_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Check the Project Files

Make sure the project contains:

```text
index.html
style.css
app.js
jquery.js
turn.js
images/
```

The JavaScript library files must be available at the paths referenced in `index.html`.

### 3. Run the Project

**Option A: Using Visual Studio Code**

1. Open the project folder in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Your browser will open the application.

**Option B: Using Python**

If Python is installed, open a terminal inside the project folder and run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### 4. Start Creating

Once the application loads:

1. Open the book by clicking or dragging the cover.
2. Edit text directly on the pages.
3. Use the formatting toolbar to customize your content.
4. Upload or paste images.
5. Add or remove pages.
6. Save your work.
7. Export your completed book.

---

## 📖 How to Use Flipbook Studio

### Step 1: Customize Your Book Title

Use the title input field in the top navigation bar.

The front cover displays the current book title automatically.

### Step 2: Open the Book

Click or drag the front cover to open the book.

The editor toolbar and book navigation controls become available when the book is open.

### Step 3: Edit Page Content

Click inside an editable page and start writing.

Use the formatting toolbar to customize text, headings, colors, lists, and alignment.

### Step 4: Insert Images

Select the image button and choose an image from your computer.

You can also paste copied images using `Ctrl + V`.

### Step 5: Manage Pages

Use the page management controls:

- **Add Page:** Creates a new editable page.
- **Remove Page:** Removes the selected or current page.
- **Previous:** Turns to the previous page.
- **Next:** Turns to the next page.
- **Close Book:** Returns to the front cover.

### Step 6: Save Your Work

Click the Save button or continue editing to trigger automatic saving.

Your book data is stored in your browser's Local Storage.

### Step 7: Export Your Book

Click the Export button.

The application generates an HTML file containing your book's title and page content.

You can open the exported file in a browser and print it if needed.

---

## ⚙️ How the Application Works

### 1. Book Initialization

When the application starts, JavaScript initializes the flipbook container using Turn.js.

The application creates:

- A front cover.
- Editable content pages.
- A back cover.

The pages are dynamically generated from the book's content array.

### 2. Dynamic Page Creation

The application stores editable page content in a JavaScript array.

Each page is generated dynamically using the `makePage()` function.

The function creates an editable content area and a page number.

### 3. Content Editing

The page editor uses HTML `contenteditable` elements.

The `input` event detects changes made by the user and updates the corresponding page content.

The formatting toolbar uses browser editing commands through JavaScript's `document.execCommand()` API.

### 4. Saving Data

The application uses browser Local Storage to store:

- Book title.
- Page content.
- HTML formatting.
- Embedded image data.

The saved data is loaded again when the application starts in the same browser.

### 5. Page Navigation

Turn.js handles page transitions and page-turning animations.

JavaScript event handlers connect the navigation buttons and keyboard arrow keys to the flipbook.

### 6. Exporting

The export functionality creates an HTML document using the current book content.

JavaScript's `Blob` API generates the downloadable file.

---

## 💾 Data Storage

Flipbook Studio currently uses browser Local Storage.

The saved data is stored under the following key:

```javascript
my-flipbook
```

The stored data follows this structure:

```json
{
  "title": "My Pokemon Gallery",
  "pages": [
    "<h2>Welcome to my gallery</h2>",
    "<h2>Charmander</h2><p>A fire-type Pokemon.</p>"
  ]
}
```

**Important storage notes:**

- Data is stored locally in the browser.
- Clearing browser storage can remove saved books.
- Saved books are not automatically synchronized across devices.
- There is currently no user authentication or cloud database.
- Embedded images can increase Local Storage usage significantly.

---

## ⚠️ Current Limitations

Flipbook Studio is a frontend project and has some limitations:

1. **Local Storage:** Books are stored in the current browser rather than a cloud database.
2. **Browser Dependency:** Saved projects are not automatically available on another device or browser.
3. **Large Images:** Large embedded images can consume significant browser storage.
4. **Automatic Pagination:** Current overflow handling moves complete content blocks. It is not yet a complete word-processor-style pagination engine.
5. **Export Format:** The current export feature generates HTML, not PDF or EPUB.
6. **Editing Compatibility:** Rich-text editing commands depend on browser support.
7. **Collaboration:** Multiple users cannot edit the same book collaboratively.

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Test the application locally.
5. Commit your changes.

```bash
git add .
git commit -m "Add: your feature description"
```

6. Push your branch.

```bash
git push origin feature/your-feature-name
```

7. Open a Pull Request.

Please keep contributions focused and test existing functionality before submitting changes.

---

## 🐛 Reporting Issues

If you discover a bug or have a feature request, open an issue in the GitHub repository.

Include:

- A clear description of the issue.
- Steps to reproduce it.
- Expected behavior.
- Actual behavior.
- Browser and operating system information.
- Screenshots or error messages, if applicable.

---

## 👨‍💻 Project Information

**Project:** Flipbook Studio  
**Category:** Web Application / Digital Publishing  
**Type:** Frontend Project  
**Architecture:** Client-side application  
**Core Technologies:** HTML, CSS, JavaScript, jQuery, Turn.js

---

**Flipbook Studio — Turn your ideas into interactive digital books.**