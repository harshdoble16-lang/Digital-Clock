function createPerson(name){
    return {
        name: name,
        greet(){
            return `Hello my name is ${this.name}`
        }
    }
}
const one = createPerson('Harsh')
const tow = createPerson('Vivek')
console.log(one.greet())
console.log(tow.greet)