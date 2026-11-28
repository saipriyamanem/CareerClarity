import mongoose from 'mongoose';
const careerSchema=new mongoose.Schema({name:{type:String,required:true,unique:true},slug:{type:String,required:true,unique:true},category:String,icon:String,description:String,role:String,example:String,salary:String,growth:String,requiredSkills:{type:[String],default:[]},coreSkills:{type:[String],default:[]},tags:{type:[String],default:[]}}, {timestamps:true});
export default mongoose.model('Career',careerSchema);
