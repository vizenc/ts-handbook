function printName(obj: { first: string; last?: string }) {
  // A safe alternative using modern JavaScript syntax:
  console.log(obj.first.toUpperCase() + " " + obj.last?.toUpperCase());
}

printName({ first: "Bob" });
printName({ first: "Bob", last: "Ross" });
