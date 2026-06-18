import { describe, expect, it } from "vitest"
import { add } from "../src/mathsFunctions"

describe("add", () =>{

    it("should add two positive numbers correctly", () =>{
    
        const sum = add(300, 400)

        expect(sum).toBe(700)
    
    })

})