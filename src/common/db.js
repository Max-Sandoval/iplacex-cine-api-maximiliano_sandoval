import { MongoClient } from "mongodb";

const uri = "mongodb://eva3_express:5VQQCBEKKdwpE0GD@ac-lrxplwu-shard-00-00.govnmvg.mongodb.net:27017,ac-lrxplwu-shard-00-01.govnmvg.mongodb.net:27017,ac-lrxplwu-shard-00-02.govnmvg.mongodb.net:27017/?ssl=true&replicaSet=atlas-i6npob-shard-0&authSource=admin&appName=cluster-express";
const client = new MongoClient(uri);

export default client;

