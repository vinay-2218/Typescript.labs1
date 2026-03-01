function greetUser(name, title) {
    if (title) {
        return 'hello, $(title) $(name)!';
    }
    return 'hello, $(name)!';
}
console.log(greetUser("vinay"));
console.log(greetUser("vinay", "Mr."));
