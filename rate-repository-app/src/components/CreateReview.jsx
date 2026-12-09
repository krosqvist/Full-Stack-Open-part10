import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import ReviewForm from './ReviewForm';
import { CREATE_REVIEW } from '../graphql/mutations';

const CreateReview = () => {
  const [createReview] = useMutation(CREATE_REVIEW);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const result = await createReview({
        variables: {
          review: {
            ownerName: values.ownerName,
            repositoryName: values.repositoryName,
            rating: Number(values.rating),
            text: values.text || null,
          },
        },
      });

      const repositoryId = result.data.createReview.repositoryId;

      navigate(`/repositories/${repositoryId}`);
    } catch (error) {
      console.log('Creating review failed:', error);
    }
  };

  return <ReviewForm onSubmit={onSubmit} />;
};

export default CreateReview;
