import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { Route, Routes } from 'react-router-native';

import RepositoryList from './RepositoryList';
import Repository from './Repository';
import CreateReview from './CreateReview';
import MyReviews from './MyReviews';
import SignIn from './SignIn';
import SignUp from './SignUp';
import AppBar from './AppBar';
import theme from '../theme';

const Main = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AppBar />
      <Routes>
        <Route path='/' element={<RepositoryList />} />
        <Route path='/repositories/:id' element={<Repository />} />
        <Route path='/review' element={<CreateReview />} />
        <Route path='/my-reviews' element={<MyReviews />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<SignUp />} />
      </Routes>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});

export default Main;
