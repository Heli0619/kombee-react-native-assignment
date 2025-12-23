import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import {
  fetchTopRepos,
  fetchMiddleRepos,
  fetchBottomRepos,
} from '../api/apiService';
import RepoCard from '../components/RepoCard';

const HomeScreen = () => {
  const [data, setData] = useState({ top: [], middle: [], bottom: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchTopRepos(),
      fetchMiddleRepos(),
      fetchBottomRepos(),
    ])
      .then(([top, middle, bottom]) => {
        setData({
          top: top.data,
          middle: middle.data,
          bottom: bottom.data,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  const renderSection = (title, items) => (
    <>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 12 }}>
        {title}
      </Text>
      <FlatList
        data={items}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <RepoCard title={item.name} description={item.description} />
        )}
      />
    </>
  );

  return (
    <View style={{ padding: 12 }}>
      {renderSection('Top Repositories', data.top)}
      {renderSection('Middle Repositories', data.middle)}
      {renderSection('Bottom Repositories', data.bottom)}
    </View>
  );
};

export default HomeScreen;
