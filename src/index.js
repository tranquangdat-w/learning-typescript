var hello = "hello world";
var user = {
    name: "test",
    id: 1
};
var getHello = function (sender) {
    return { name: "hello ".concat(sender), id: 1 };
};
console.log(getHello("dat dep trai"));
console.log(user);
