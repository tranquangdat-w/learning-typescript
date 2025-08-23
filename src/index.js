var hello = "hello world";
var user = {
    name: "test",
    id: 1
};
var getHello = function (sender) {
    return { name: "hello ".concat(sender), id: 1 };
};
var UserAccount = /** @class */ (function () {
    function UserAccount(name, id) {
        this.id = id;
        this.name = name;
    }
    return UserAccount;
}());
var user1 = new UserAccount("dat", 1);
var test = true;
var xinh = "giang";
var diffTypeVar = true;
if (typeof diffTypeVar === 'boolean') {
    console.log("boolean checke");
}
var helloworld = {
    add: function (obj) {
        console.log(obj);
    },
    get: function () {
        return "hello";
    },
};
var logPoint = function (point) {
    console.log("x: ".concat(point.x, ", ").concat(point.y));
};
var point = { x: 3, y: 4, z: 10 };
logPoint(point);
