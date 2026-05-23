# Overview

For this project, I wanted to improve my understanding of JavaScript by building a small interactive web application. As a software engineer, I want to become more confident using JavaScript to create programs that respond to user actions and update the page dynamically. I also wanted more practice connecting JavaScript with HTML and CSS in a real project instead of only working with small examples.

The software I wrote is a web-based to-do list application. It allows users to add tasks, mark tasks as completed, delete tasks, and create subtasks. The program updates the page immediately when the user interacts with it, which helped me practice working with the DOM, event listeners, arrays, functions, and objects. I also added recursion by allowing subtasks to be displayed inside main tasks, and I added error handling by throwing and catching errors when the user tries to submit invalid input.


My purpose for writing this software was to strengthen my understanding of JavaScript syntax and logic in a practical way. Through this project, I was able to practice variables, strings, conditionals, functions, arrays, array methods, event handling, recursion, and exception handling. I also learned more about how JavaScript can be used to make web pages interactive and user friendly.

# How to Run the Program

To run this program, open the project folder and open the `index.html` file in a web browser. Another option is to open the folder in Visual Studio Code and run the project with the Live Server extension.

Once the page is open, type a task into the input box and click **Add Task**. You can also press Enter to add the task. After a task appears, you can mark it as complete, delete it, or add a subtask.

# How the Code Works

The `index.html` file creates the structure of the page. It includes the title, the input box, the Add Task button, the message area, and the empty task list where JavaScript adds the tasks.

The `script.js` file contains the main JavaScript logic. It stores tasks in an array, adds new tasks, displays tasks on the screen, marks tasks as complete, deletes tasks, and handles subtasks. The project also uses recursion to work with subtasks and uses `try`, `catch`, and `throw new Error()` for error handling.

[Software Demo Video](https://youtu.be/FCg-OPBeM1I)

# Development Environment

To develop this project, I used Visual Studio Code as my code editor and Google Chrome as my browser for testing. I also used the browser console and developer tools to debug problems and better understand how the code was working. I used GitHub to publish the final project.

The main programming language used in this project was JavaScript. I also used HTML to build the structure of the page and CSS to style it. In addition, I used Bootstrap as an external library to make the layout, buttons, spacing, and overall design cleaner and easier to work with.

# Useful Websites

- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN Web Docs - Document Object Model (DOM)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [W3Schools JavaScript Tutorial](https://www.w3schools.com/js/)

# Future Work

- Add filter buttons to show all tasks, completed tasks, or incomplete tasks
- Improve the design to make the app look more polished
- Add a due date or priority level for each task
- Replace the prompt for subtasks with a better input field on the page