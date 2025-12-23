import axios from 'axios';

export const fetchTopRepos = () =>
  axios.get('http://app-interview.easyglue.in/top_repository.json');

export const fetchMiddleRepos = () =>
  axios.get('http://app-interview.easyglue.in/middle_repository.json');

export const fetchBottomRepos = () =>
  axios.get('http://app-interview.easyglue.in/bottom_repository.json');

export const fetchCategories = () =>
  axios.get('http://app-interview.easyglue.in/category_repository.json');
