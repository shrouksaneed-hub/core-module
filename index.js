//  1. Write a function that logs the current file path and directory

const path = require('path')

console.log("File Path :", __filename)
console.log("Directory Path :", __dirname)

// ========================================================================================

// 2. Write a function that takes a file path and returns its file name.

function getFileName(__filename) {
    console.log("File Name :", path.basename(__filename))
}

getFileName("/user/files/report.pdf")

// ========================================================================================

// 3. Write a function that builds a path from an object

function formatPath() {
    // console.log(path.parse(__filename));
    console.log(path.format({
        root: 'D:\\',
        dir: 'D:\\NodeJs\\assignments\\assignment2',
        base: 'index.js',
        ext: '.js',
        name: 'index'
    }))
}

formatPath()

// ==========================================================================================

// 4. Write a function that returns the file extension from a given file path.

function fileExt(__filename) {
    console.log(path.extname(__filename))
}

fileExt('/home/app/main.js')

// =========================================================================================

// 5. Write a function that parses a given path and returns its name and ext.

function fileInfo() {
    console.log(path.parse(__filename))
}
fileInfo()

// ==========================================================================================

// 6. Write a function that checks whether a given path is absolute.

function isAbsolute(file) {
    console.log(path.isAbsolute(file))
}
isAbsolute("/home/user/file.txt")

// ==========================================================================================

// 7. Write a function that joins multiple segments

console.log(path.join("src", "components", "App.js"))

// ===========================================================================================

// 8. Write a function that resolves a relative path to an absolute one.

console.log("Absolute path : ", path.resolve("./index.js"))

// ============================================================================================

// 9. Write a function that joins two paths.

console.log(path.join("/folder1", "folder2/file.txt"))

// ============================================================================================

// 10. Write a function that deletes a file asynchronously.