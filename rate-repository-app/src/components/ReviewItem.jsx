import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    flexDirection: 'row',
    gap: 15,
  },
  ratingContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#0366d6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rating: {
    color: '#0366d6',
  },
  reviewContent: {
    flex: 1,
    gap: 5,
  },
  username: {
    fontWeight: 'bold',
  },
  date: {
    color: '#666',
  },
});

const ReviewItem = ({ review }) => {
  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <Text style={styles.rating} fontWeight='bold'>
          {review.rating}
        </Text>
      </View>

      <View style={styles.reviewContent}>
        <Text style={styles.date}>
          {format(new Date(review.createdAt), 'dd MMM yyyy')}
        </Text>

        <Text>{review.text}</Text>
      </View>
    </View>
  );
};

export default ReviewItem;
