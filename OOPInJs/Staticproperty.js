class User {
    constructor(username) {
        this.username = username
    }

    logMe() {
        console.log(`Username: ${this.username}`);
    }

    static createId() {
        return `123`
    }
}

const Tripti = new User("Tanya")

class Teacher extends User {
    constructor(username, email) {
        super(username)
        this.email = email
    }
}

const Tripti = new Teacher("Tanya", "t@phone.com")
console.log(Teacher.createId());

//console.log(Tanya.createId());