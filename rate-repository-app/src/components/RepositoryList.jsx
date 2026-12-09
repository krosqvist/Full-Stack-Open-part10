import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { FlatList, View, StyleSheet, Pressable, TextInput } from 'react-native';
import { useNavigate } from 'react-router-native';
import { Picker } from '@react-native-picker/picker';
import RepositoryItem from './RepositoryItem';
import theme from '../theme';
import useRepositories from '../hooks/useRepositories';
import Text from './Text';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

export const RepositoryListContainer = ({
  repositories,
  onPressRepository,
  ListHeaderComponent,
}) => {
  return (
    <FlatList
      data={repositories}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressRepository?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={ListHeaderComponent}
      style={{ backgroundColor: theme.colors.background }}
    />
  );
};

const RepositoryList = () => {
  const [sort, setSort] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500);
  const navigate = useNavigate();
  const sortingOptions = {
    latest: {
      orderBy: 'CREATED_AT',
      orderDirection: 'DESC',
    },
    highest: {
      orderBy: 'RATING_AVERAGE',
      orderDirection: 'DESC',
    },
    lowest: {
      orderBy: 'RATING_AVERAGE',
      orderDirection: 'ASC',
    },
  };

  const { orderBy, orderDirection } = sortingOptions[sort];

  const { repositories, loading, error } = useRepositories(
    orderBy,
    orderDirection,
    debouncedSearchKeyword,
  );

  const onPressRepository = (id) => {
    navigate(`/repositories/${id}`);
  };

  const ListHeader = (
    <View>
      <TextInput
        placeholder='Search repositories'
        value={searchKeyword}
        onChangeText={setSearchKeyword}
        style={{
          padding: 10,
          margin: 10,
          borderWidth: 1,
          borderColor: '#999',
          borderRadius: 5,
        }}
      />
      <Picker selectedValue={sort} onValueChange={(value) => setSort(value)}>
        <Picker.Item label='Latest repositories' value='latest' />
        <Picker.Item label='Highest rated repositories' value='highest' />
        <Picker.Item label='Lowest rated repositories' value='lowest' />
      </Picker>
    </View>
  );

  if (loading && repositories.length === 0) {
    return null;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  return (
    <RepositoryListContainer
      repositories={repositories}
      onPressRepository={onPressRepository}
      ListHeaderComponent={ListHeader}
    />
  );
};

export default RepositoryList;
