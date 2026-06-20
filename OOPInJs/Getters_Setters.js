class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}Tanya`
    }

    set password(value){
        this._password = value
    }
}

const Tripti = new User("l@Tanya.ai", "abc")
console.log(Tripti.email);