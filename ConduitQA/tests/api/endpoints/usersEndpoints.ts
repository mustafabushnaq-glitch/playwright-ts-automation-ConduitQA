const userData= {
  user: {
    email: "test6776@example.com",
  password: "test",
   username: "test6776"
  }
};
const baseUrl ='https://api.realworld.show/api/';

async function gethome(request) {
    const response =await request.get(baseUrl+'articles');
    return response;
}



async function signIn(request) {
    const response =await request .post(baseUrl+'users/login',{ data:userData});
        
        

return response;
}

async function signUp(request) {
    const response = await request .post(baseUrl+'users',{ data:userData})
        
        
        

return response;
}

export default {gethome ,signIn,signUp};