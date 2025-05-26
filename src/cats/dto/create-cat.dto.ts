import { Cat } from "../interfaces/cat.interface"

export class CreateCatDto implements Cat {
    // dto 意思是 data transfer object
    // 意思是用户交换数据用的数据对象
    name: string
    age: number
    breed: string
}