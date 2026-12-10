// الحصول على التاريخ والوقت الحاليين
var currentDate = new Date();

// قراءة التاريخ والوقت بتوقيت مصر (EET)
var cairoParts = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
}).formatToParts(new Date());
function cairoPart(type) {
  return Number(cairoParts.find(function (p) { return p.type === type; }).value);
}

var months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
var monthName = months[cairoPart("month") - 1];

// تنسيق الوقت
var hours = cairoPart("hour");
var minutes = cairoPart("minute");
var ampm = hours >= 12 ? "pm" : "am";
hours = hours % 12;
hours = hours ? hours : 12; // يعيد ١٢ بدلاً من ٠ عند الظهر
minutes = minutes < 10 ? "0" + minutes : minutes; // إضافة صفر إذا كانت الدقائق أقل من ١٠

// تنسيق اليوم
var day = cairoPart("day");
var year = cairoPart("year");

// إعداد الصيغة النهائية للتاريخ والوقت
var formattedDateTime =
  monthName + " " + day + ", " + year + " at " + hours + ":" + minutes + ampm + " EET";

// عرض التاريخ والوقت في العناصر التي تحمل الكلاس المحددة
var dateTimeDisplays = document.querySelectorAll(".dateTimeDisplay");

dateTimeDisplays.forEach(function (element) {
  element.innerHTML = "<small>" + formattedDateTime + "</small>";
});

document.querySelector("a").addEventListener("click", function (event) {
  console.log("Link clicked!");
});
