import { foxRun } from "../fox.ts"
import type { Level } from "../game.ts"
import { ch1 } from "./ch1.ts"
import { ch3 } from "./ch3.ts"
import { ch4 } from "./ch4.ts"
import { ch5 } from "./ch5.ts"
import { ch6 } from "./ch6.ts"
import { shift } from "./shift.ts"

export const levels: Level[] = [foxRun, ...ch1, ...ch3, ...ch4, ...ch5, ...ch6, ...shift]
