const prices: number[] = [10, 25, 50, 15];

let total = 0;
for (const price of prices) {
    total = total + price;
}

let total_reduce = prices.reduce((total, price, i, prices) => {
    return total + price;
}, 0);

///////////////////////////////////////////

interface User {
    id: number;
    name: string;
    isActive: boolean;
}

const users: User[] = [
    { id: 1, name: "Alice", isActive: true },
    { id: 2, name: "Bob", isActive: false },
    { id: 3, name: "Charlie", isActive: true },
];

const activeUserNames = users
    .filter((user) => {
        return user.isActive;
    })
    .map((user) => {
        return user.name.toUpperCase();
    });

console.log(activeUserNames); // ["ALICE", "CHARLIE"]

const activeUserNamesReduce: string[] = users.reduce((acc: string[], user: User, i: number, users: User[]) => {
    if (user.isActive) {
        acc.push(user.name.toUpperCase());
    }
    return acc;
}, []);
