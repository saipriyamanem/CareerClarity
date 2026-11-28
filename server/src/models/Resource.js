import mongoose from 'mongoose';
const resourceSchema=new mongoose.Schema({skill:{type:String,required:true,unique:true},free:{name:String,url:String},paid:{name:String,url:String}},{timestamps:true});
export default mongoose.model('Resource',resourceSchema);
