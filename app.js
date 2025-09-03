var a = 10;
document.write("The value of a is: " + a + "<br><br>");
document.write("The value of ++a is: " + ++a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + a++ + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + --a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + a-- + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

var a = 2;
var b = 1;

document.write("result is: " + --a + "<br>");
document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");
document.write("result is: " + (--a - --b) + "<br><br>");
document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");
document.write("result is: " + (--a - --b + ++b) + "<br><br>");
document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");
document.write("result is " + (--a - --b + ++b + b--) + "<br><br>");

var name = prompt("Enter the name");
document.write("Assalamualaikum " + name + "<br><br>");


var subject1 = prompt("Type your First subject ");
var subject2 = prompt("Type your Second subject ");
var subject3 = prompt("Type your Third subject ");

var total_Marks_per_subject = 100;

var obtained_Marks1 = +prompt("Type your marks");
var obtained_Marks2 = +prompt("Type your marks");
var obtained_Marks3 = +prompt("Type your marks");

var total_obtained_Marks = obtained_Marks1 + obtained_Marks2 + obtained_Marks3;

var grand_total_Marks = 3 * total_Marks_per_subject;

var percentage = (obtained_Marks1 / grand_total_Marks) * 100;
var percentage = (obtained_Marks2 / grand_total_Marks) * 100;
var percentage = (obtained_Marks3 / grand_total_Marks) * 100;
var percentage = (total_obtained_Marks / grand_total_Marks) * 100;



document.write("Subject" + "        " + "Total Marks" + "         " + "Obtained Marks" + "   " + "Percentage" + "<br>");
document.write("<pre>" + subject1 + "    " + total_Marks_per_subject + "   " + obtained_Marks1 + "     " + percentage + "%" + "<br>");
document.write("<pre>" + subject2 + "    " + total_Marks_per_subject + "   " + obtained_Marks2 + "     " + percentage + "%" + "<br>");
document.write("<pre>" + subject3 + "    " + total_Marks_per_subject + "   " + obtained_Marks3 + "     " + percentage + "%" + "<br>");
document.write("<pre>" + "        " + grand_total_Marks + "   " + total_obtained_Marks + "        " + percentage + "%" + "<br>");

