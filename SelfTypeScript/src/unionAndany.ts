let subs: number | string = "1M";

// This is how we use union in production code

let apiRequestStatus: "pending" | "success" | "error" = "pending";

apiRequestStatus = "success";

let airlineSeat: "asile" | "middle" | "window" = "asile";
airlineSeat = "middle";

let orders = ["12", "20", "28", "42"];

// let currentorder;
let currentorder:any;   // -> any type

for (let order of orders) {
  if (order === "12") {
    currentorder = order;
    break;
  }
  currentorder = "11";
}

console.log(currentorder)
