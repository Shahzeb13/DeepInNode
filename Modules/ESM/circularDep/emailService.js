import { userReady } from './userService.js'


console.log("isUserReady", userReady)
export const emailReady = true;



// 1. Break the circular dependency
// 2. Move shared code to a third file
// 3. Read imported values inside functions, not top-level
// 4. Use dependency injection