async function fetchUser() {
  try{
    const response = await fetch('https://jsonplacehol.typicode.com/users/1');

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching user:', error.message);
    throw error; // Rethrow the error to be handled by the caller
  }
}

async function showUser(){
  try {
    const user = await fetchUser();
    console.log('User data:', user);
  } catch (error) {
    console.error("Unable to show user:", error.message);
  }
}

showUser();