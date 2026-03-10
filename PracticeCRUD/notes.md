# commands =>
    npm init -y
    npm i express mongoose dotenv jsonwebtoken cors 

# lean() method -> // It is used to return plain JavaScript objects instead of Mongoose documents. This can improve performance when you don't need the additional features provided by Mongoose documents, such as getters, setters, and virtuals. When you call lean() on a query, it tells Mongoose to skip the process of converting the MongoDB documents into Mongoose documents, resulting in faster query execution and reduced memory usage.

// In the context of the provided code, using lean() in the GET / route would mean that the orders returned from the database would be plain JavaScript objects, which can be more efficient if you don't need to use any of the Mongoose document methods or features on those orders.


# populate()=> // It is used to fetch the related data from another collection based on the reference field. In this case, it will fetch the user details (name and email) for each order based on the userId field in the Orders collection.

// The populate() method is used to replace the specified field (userId) in the Orders collection with the actual data from the referenced User collection. In this case, it will fetch the name and email of the user associated with each order.