import { createContext, useCallback, useContext, useEffect, useReducer, useState } from "react";

//create context
const AppContext = createContext();

//Reducer function for watchlist
function watchlistReducer(state, action){
    switch(action.type){
        case "ADD":
            if(state.includes(action.payload)){
                return state;
            }
            return [...state, action.payload];

        case "REMOVE":
            return state.filter(
                id=>id!==action.payload
            );
            default:
            return state;
    }
}

//context provider
export function AppProvider({children}){

    const logout = () =>{
        setUser(null);
        localStorage.removeItem("user");
    };
    //login user state
    const [user, setUser] = useState(()=>{
        return JSON.parse(
            localStorage.getItem("netflix_user")
        ) || null;
    });

    //watchlist using useReducer
    const [watchlist, dispatch] = useReducer(
        watchlistReducer,[],()=> JSON.parse(localStorage.getItem("netflix_watchlist")||"[]")
    );

    //save watchlist in LocalStorage
    useEffect(()=>{
        localStorage.setItem("netflix_watchlist", JSON.stringify(watchlist));
    }, [watchlist]);

    //login function
    const login = useCallback((email, password)=>{
        const users = JSON.parse(
            localStorage.getItem("netflix_users")||"[]"
        );
        const foundUser = users.find(item => item.email === email && item.password === password);
    
    //Demo login
    if(!foundUser && !(email === "os@gmail.com" && password === "12345")){
        return false;
    }

    const loggedInUser = foundUser ? {name:foundUser.name, email:foundUser.email}:{name:"Os", email};
    localStorage.setItem("Netflix_user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return true;

},[]);

//Signup Function
const signup = useCallback((name, email, password)=>{
    const users = JSON.parse(localStorage.getItem("Netflix_users")||"[]");

    const exists = users.find(item => item.email === email);
    if(exists){
        return false;
    }

    const newUser = {name, email, password};

    users.push(newUser);

    localStorage.setItem("Netflix_users", JSON.stringify(users));
    const newUserData = {name, email};

    localStorage.setItem("Netflix_user", JSON.stringify(newUserData));
    setUser(newUserData);
    return true;
},[]);

//Logout Function
const Logout = useCallback(()=>{
    localStorage.removeItem("Netflix_user");
    setUser(null);
},[]);

//add movie to the watchlist
const addToList = useCallback((id)=>{
    dispatch({
        type:"ADD",
        payload:id
    });
},[]);

//Remove movie from watchlist
const removeFromList = useCallback((id)=>{
    dispatch({
        type: "REMOVE",
        payload:id
    });
},[]);

//context values
const value = {
    user, login, signup, logout, watchlist, addToList, removeFromList
};
return(
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
);
}

//Custom hook
export function useAppContext(){
    return useContext(AppContext);
}


//AppProvider - share user and watchlist information with all components
//login() - checks the demo account or registered users.
//singup() - create a demo account
//logout() - clears the active session.
//watchListReducer() - handles ADD and REMOVE actions