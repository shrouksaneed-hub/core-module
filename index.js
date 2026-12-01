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

const fs = require("fs")

// let myPath = path.resolve("text.txt")

// fs.unlink(myPath, (error) => {
//     if (error) console.log(error.message)
//     else console.log("successfully deleted")
// })

// ===========================================================================================

// 11. Write a function that creates a folder synchronously.

// try {
//     fs.mkdirSync("folder1")
//     console.log("“Success”")
// } catch (error) {
//     console.log(error)
// }

// ===========================================================================================

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.

const { EventEmitter } = require("events")

const events = new EventEmitter();

events.on("start", () => {
    console.log("Welcome")
})

events.emit("start")

// ===========================================================================================

// 13. Emit a custom "login" event with a username parameter.

events.on("Login", (username) => {
    console.log(`Successful login Mr.${username}`)
})

events.emit("Login", "Ali")

// ============================================================================================

// 14. Read a file synchronously and log its contents.

let filePath = path.resolve("note.txt")

try {
    const data = fs.readFileSync(filePath, { encoding: 'utf8' })
    console.log(data)

} catch (error) {
    console.log(error)
}

// ===================================================================================

// 15. Write asynchronously to a file.

const fsPromises = require("fs/promises")
const { json } = require('stream/consumers')

async function writeNoteFile() {
    await fsPromises.writeFile(filePath, "\nAsync save ", { flag: "a" })
}

writeNoteFile()

// ============================================================================================

// 16. Check if a directory exists. 

console.log(fs.existsSync("note.txt"))

// ===============================================================================================

// 17. Write a function that returns the OS platform and CPU architecture.





// ================================================================================================

// 18. Use a readable stream to read a file in chunks and log each chunk. 







