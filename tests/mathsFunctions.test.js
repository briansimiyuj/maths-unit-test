import { describe, expect, it } from "vitest"
import { add, divide, multiply, power, square, squareRoot, subtract } from "../src/mathsFunctions"

describe("add", () =>{

    it("should add two positive numbers correctly", () =>{
    
        const sum = add(300, 400)

        expect(sum).toBe(700)
    
    })

    it("should add a positive and a negative number correctly", () =>{

        const sum = add(300, -400)

        expect(sum).toBe(-100)

    })

    it("should add two negative numbers correctly", () =>{

        const sum = add(-300, -400)

        expect(sum).toBe(-700)

    })

})

describe("subtract", () =>{

    it("should subtract two positive numbers correctly", () =>{

        const difference = subtract(800, 400)

        expect(difference).toBe(400)

    })

    it("should subtract larger number from smaller number correctly", () =>{

        const difference = subtract(400, 800)

        expect(difference).toBe(-400)

    })

})

describe("multiply", () =>{

    it("should multiply two positive numbers correctly", () =>{

        const product = multiply(300, 400)

        expect(product).toBe(120000)

    })

    

    it("should multiply a positive and a negative number correctly", () =>{

        const product = multiply(300, -400)

        expect(product).toBe(-120000)

    })


    it("should multiply two negative numbers correctly", () =>{

        const product = multiply(-300, -400)

        expect(product).toBe(120000)

    })

    it("should return 0 when multiplying by 0", () =>{
    
        const product = multiply(300, 0)

        expect(product).toBe(0)
    
    })

})

describe("divide", () =>{

    it("should divide two positive numbers correctly", () =>{

        const quotient = divide(800, 400)

        expect(quotient).toBe(2)

    })

    it("should return NaN when dividing by 0", () =>{
    
        const quotient = divide(800, 0)

        expect(quotient).toBeNaN()
    
    })

})

describe("power", () =>{

    describe("when the base is positive", () =>{

        it("should return the correct power", () =>{

            const powerResult = power(2, 3)

            expect(powerResult).toBe(8)

        })

        it("should return 1 when the exponent is 0", () =>{

            const powerResult = power(2, 0)

            expect(powerResult).toBe(1)

        })

        it("should return the base when the exponent is 1", () =>{
        
            const powerResult = power(2, 1)

            expect(powerResult).toBe(2)
        
        })
    
    })

    describe("when the base is negative", () =>{

        it("should return the correct power", () =>{

            const powerResult = power(-2, 3)

            expect(powerResult).toBe(-8)

        })

    })

})

describe("sqrt", () =>{

    it("should return the correct square root", () =>{

        const sqrtResult = squareRoot(9)

        expect(sqrtResult).toBe(3)

    })

    it("should return NaN when the argument is negative", () =>{

        const sqrtResult = squareRoot(-9)

        expect(sqrtResult).toBeNaN()

    })

})

describe("square", () =>{

    it("should return the correct square", () =>{
    
        const squareResult = square(3)

        expect(squareResult).toBe(9)
    
    })

    it("should return a positive square if the base is negative", () =>{
    
        const squareResult = square(-3)

        expect(squareResult).toBe(9)
    
    })

})