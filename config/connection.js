const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://thaha00:thaha123@cluster0.akyqusp.mongodb.net/?retryWrites=true&w=majority';
const client = new MongoClient(uri);

let db = null;

module.exports.connect = async () => {
  try {
    await client.connect();
    db = client.db('signup');
    console.log('Atlas Database connected');
  } catch (err) {
    console.error('Database connection error:', err);
    throw err;
  }
};

module.exports.get = () => {
  return db;
};





// const { MongoClient } = require('mongodb');

// const uri = 'mongodb://127.0.0.1:27017';
// const client = new MongoClient(uri);

// let db = null; // ഡാറ്റാബേസ് സൂക്ഷിക്കാൻ ഒരു വേരിയബിൾ

// module.exports.connect = async () => {
//   try {
//     await client.connect();
//     db = client.db('signup'); // 'signup' എന്ന ഡാറ്റാബേസ് എടുക്കുന്നു
//     console.log('Database connected');
//   } catch (err) {
//     console.error('Database connection error:', err);
//     throw err;
//   }
// };

// // മറ്റു ഫയലുകളിൽ നിന്ന് ഡാറ്റാബേസ് കിട്ടാൻ ഈ ഫംഗ്ഷൻ സഹായിക്കും
// module.exports.get = () => {
//   return db;
// };

// // const { MongoClient } = require('mongodb')

// // const uri = 'mongodb://127.0.0.1:27017'
// // const client = new MongoClient(uri)

// // module.exports.connect = async () => {
// //   try {
// //     await client.connect()
// //     console.log('Database connected')
// //     return client.db('signup')
// //   } catch (err) {
// //     console.error('Database connection error:', err)
// //     throw err
// //   }
// // }