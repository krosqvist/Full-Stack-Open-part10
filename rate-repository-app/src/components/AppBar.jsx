import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { useNavigate, Link } from 'react-router-native';
import { ME } from '../graphql/queries';
import useSignOut from '../hooks/useSignOut';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.appBar,
    flexDirection: 'row',
  },
  tab: {
    padding: 15,
  },
  text: {
    color: theme.colors.appBarText,
    fontWeight: theme.fontWeights.bold,
  },
});

const AppBar = () => {
  const { data } = useQuery(ME);
  const signOut = useSignOut();
  const navigate = useNavigate();

  const onSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <Link to='/' style={styles.tab}>
          <Text style={styles.text}>Repositories</Text>
        </Link>

        {data?.me && (
          <Link to='/review' style={styles.tab}>
            <Text style={styles.text}>Create a review</Text>
          </Link>
        )}

        {data?.me && (
          <Link to='/my-reviews' style={styles.tab}>
            <Text style={styles.text}>My reviews</Text>
          </Link>
        )}

        {data?.me ? (
          <Pressable style={styles.tab} onPress={onSignOut}>
            <Text style={styles.text}>Sign out</Text>
          </Pressable>
        ) : (
          <Link to='/signin' style={styles.tab}>
            <Text style={styles.text}>Sign in</Text>
          </Link>
        )}

        {!data?.me && (
          <Link to='/signup' style={styles.tab}>
            <Text style={styles.text}>Sign up</Text>
          </Link>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
