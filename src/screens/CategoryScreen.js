import React, { useEffect, useState } from 'react';
import { FlatList, Text } from 'react-native';
import { fetchCategories } from '../api/apiService';
import RepoCard from '../components/RepoCard';

const CategoryScreen = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories().then(res => setCategories(res.data));
  }, []);

  return (
    <FlatList
      data={categories}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => (
        <RepoCard title={item.name} description={item.description} />
      )}
    />
  );
};

export default CategoryScreen;
