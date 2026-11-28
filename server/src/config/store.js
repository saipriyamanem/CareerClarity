import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Career from '../models/Career.js';
import Resource from '../models/Resource.js';
import { careers as seedCareers, resources as seedResources } from '../data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');
const mode = (process.env.DB_MODE || 'json').toLowerCase();

export const isMongoMode = () => mode === 'mongo';

async function read(name) {
  try { return JSON.parse(await fs.readFile(path.join(DATA_DIR, name), 'utf8')); }
  catch { return []; }
}
async function write(name, data) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, name), JSON.stringify(data, null, 2));
}
function id() { return crypto.randomUUID(); }

export async function initStore() {
  if (isMongoMode()) return;
  await fs.mkdir(DATA_DIR, { recursive: true });
  const careers = await read('careers.json');
  const resources = await read('resources.json');
  const users = await read('users.json');
  if (!careers.length) await write('careers.json', seedCareers.map((c) => ({ ...c, _id: id() })));
  if (!resources.length) await write('resources.json', seedResources.map((r) => ({ ...r, _id: id() })));
  if (!users.length) await write('users.json', []);
}

export async function findUserByEmail(email) {
  const value = email?.toLowerCase();
  if (isMongoMode()) return User.findOne({ email: value });
  const users = await read('users.json');
  return users.find((u) => u.email === value) || null;
}
export async function findUserById(userId) {
  if (isMongoMode()) return User.findById(userId).populate('selectedCareer');
  const users = await read('users.json');
  const user = users.find((u) => u._id === userId);
  if (!user) return null;
  const career = await getCareerById(user.selectedCareer);
  return { ...user, selectedCareer: career || null, save: async () => updateUser(user._id, user) };
}
export async function createUser(data) {
  if (isMongoMode()) return User.create(data);
  const users = await read('users.json');
  const user = { _id: id(), name: data.name, email: data.email.toLowerCase(), passwordHash: data.passwordHash, college: data.college || '', year: data.year || '', selectedCareer: null, skills: {}, readiness: 0, xp: 0, badges: [], progress: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  users.push(user); await write('users.json', users); return user;
}
export async function updateUser(userId, patch) {
  if (isMongoMode()) return User.findByIdAndUpdate(userId, patch, { new: true }).populate('selectedCareer');
  const users = await read('users.json');
  const index = users.findIndex((u) => u._id === userId);
  if (index < 0) return null;
  users[index] = { ...users[index], ...patch, updatedAt: new Date().toISOString() };
  await write('users.json', users); return users[index];
}

export async function listCareers(query = '') {
  if (isMongoMode()) {
    const filter = query ? { $or: [{ name: { $regex: query, $options: 'i' } }, { category: { $regex: query, $options: 'i' } }, { tags: { $regex: query, $options: 'i' } }] } : {};
    return Career.find(filter).sort({ name: 1 });
  }
  const careers = await read('careers.json');
  const q = query.toLowerCase();
  return careers.filter((c) => !q || [c.name, c.category, ...(c.tags || [])].some((x) => String(x).toLowerCase().includes(q))).sort((a,b) => a.name.localeCompare(b.name));
}
export async function getCareerBySlug(slug) {
  if (isMongoMode()) return Career.findOne({ slug });
  const careers = await read('careers.json'); return careers.find((c) => c.slug === slug) || null;
}
export async function getCareerById(careerId) {
  if (!careerId) return null;
  if (isMongoMode()) return Career.findById(careerId);
  const careers = await read('careers.json'); return careers.find((c) => c._id === careerId) || null;
}
export async function listResources(skills = []) {
  if (isMongoMode()) return skills.length ? Resource.find({ skill: { $in: skills } }) : Resource.find().sort({ skill: 1 });
  const resources = await read('resources.json');
  return skills.length ? resources.filter((r) => skills.includes(r.skill)) : resources.sort((a,b) => a.skill.localeCompare(b.skill));
}

export async function seedStore() {
  if (isMongoMode()) {
    await Career.deleteMany({}); await Resource.deleteMany({});
    await Career.insertMany(seedCareers); await Resource.insertMany(seedResources); return;
  }
  await write('careers.json', seedCareers.map((c) => ({ ...c, _id: id() })));
  await write('resources.json', seedResources.map((r) => ({ ...r, _id: id() })));
}
