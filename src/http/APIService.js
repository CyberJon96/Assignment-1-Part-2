import axios from 'axios';
// An empty base resolves API paths at the root of the frontend's origin.
const API_URL = (process.env.VUE_APP_API_BASE_URL || '').replace(/\/+$/, '');

export class APIService {
  constructor() {
  }
  getSkill(param_pk) {
    const url = `${API_URL}/api/skills/${param_pk}`;
    return axios.get(url);
  }
    getSkillList() {
    const url = `${API_URL}/api/skills/`;
    return axios.get(url);
  }
  addNewSkill(skill){
    const url = `${API_URL}/api/skills/`;
    return axios.post(url, skill);
  }
  updateSkill(skill){
    const url = `${API_URL}/api/skills/${skill.id}`;
    return axios.put(url, skill);
  }
  deleteSkill(skill_id){
    const url = `${API_URL}/api/skills/${skill_id}`;
    return axios.delete(url);
  }
}
