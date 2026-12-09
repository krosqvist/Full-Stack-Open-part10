import { FlatList, Pressable, View, StyleSheet, Alert } from 'react-native';
import { useQuery, useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { ME } from '../graphql/queries';
import { DELETE_REVIEW } from '../graphql/mutations';
import Text from './Text';
import ReviewItem from './ReviewItem';

const styles = StyleSheet.create({
  reviewCard: {
    backgroundColor: 'white',
    borderRadius: 5,
    overflow: 'hidden',
  },
  repositoryName: {
    paddingHorizontal: 15,
    paddingTop: 15,
    fontWeight: 'bold',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    gap: 10,
  },
  button: {
    backgroundColor: '#0366d6',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#d73a4a',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  separator: {
    height: 10,
  },
  empty: {
    padding: 15,
  },
});

const MyReviews = () => {
  const navigate = useNavigate();

  const { data, loading, error, refetch } = useQuery(ME, {
    fetchPolicy: 'cache-and-network',
    variables: { includeReviews: true },
  });

  const [deleteReview] = useMutation(DELETE_REVIEW);

  const handleDelete = (reviewId) => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteReview({
                variables: { id: reviewId },
              });

              await refetch();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete the review.');
              console.log('Deleting review failed:', error);
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  if (loading) {
    return <Text>Loading reviews...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  const reviews = data?.me?.reviews?.edges.map((edge) => edge.node) || [];

  const renderReview = ({ item }) => (
    <View style={styles.reviewCard}>
      <Text style={styles.repositoryName}>{item.repository.fullName}</Text>

      <ReviewItem review={item} />

      <View style={styles.buttons}>
        <Pressable
          style={styles.button}
          onPress={() => navigate(`/repositories/${item.repository.id}`)}
        >
          <Text style={styles.buttonText}>View repository</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.deleteButton]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <FlatList
      data={reviews}
      renderItem={renderReview}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text>You have not written any reviews yet.</Text>
        </View>
      }
    />
  );
};

export default MyReviews;
