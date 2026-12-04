import { UserContext } from "./UserContext";

export function UserProvider({children}) {
    const username = "John Doe";
    
    return (
        <UserContext.Provider value={username}>
            {children}
        </UserContext.Provider>
    )
}