function greetUser(name: string, title?: string): string {
    if(title) {
        return 'hello,';

    }
    return 'hello';
}
console.log(greetUser("vinay"));
console.log(greetUser("vinay","Mr."));