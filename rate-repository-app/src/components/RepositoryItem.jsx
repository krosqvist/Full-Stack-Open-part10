import { View, Image, StyleSheet, Button } from 'react-native';
import * as Linking from 'expo-linking';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.repositoryItem,
    padding: 15,
    gap: 5,
  },
  header: {
    flexDirection: 'row',
    gap: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  headerText: {
    flex: 1,
    gap: 5,
  },
  language: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    padding: 5,
    borderRadius: 5,
  },
  languageText: {
    color: '#ffffff',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 10,
  },
  stat: {
    alignItems: 'center',
    gap: 5,
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }

  return count.toString();
};

const RepositoryItem = ({ item, showGitHubButton = false }) => {
  return (
    <View style={styles.container} testID='repositoryItem'>
      <View style={styles.header}>
        <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />

        <View style={styles.headerText}>
          <Text fontWeight='bold' fontSize='subheading'>
            {item.fullName}
          </Text>

          <Text color='textSecondary'>{item.description}</Text>

          <View style={styles.language}>
            <Text style={styles.languageText}>{item.language}</Text>
          </View>
        </View>
      </View>

      <View style={styles.stats}>
        <RepositoryStat
          label='Stars'
          value={formatCount(item.stargazersCount)}
        />

        <RepositoryStat label='Forks' value={formatCount(item.forksCount)} />

        <RepositoryStat label='Reviews' value={formatCount(item.reviewCount)} />

        <RepositoryStat
          label='Rating'
          value={formatCount(item.ratingAverage)}
        />
      </View>
      {showGitHubButton && (
        <Button
          title='Open in GitHub'
          onPress={() => Linking.openURL(item.url)}
        />
      )}
    </View>
  );
};

const RepositoryStat = ({ label, value }) => {
  return (
    <View style={styles.stat}>
      <Text fontWeight='bold'>{value}</Text>
      <Text color='textSecondary'>{label}</Text>
    </View>
  );
};

export default RepositoryItem;
