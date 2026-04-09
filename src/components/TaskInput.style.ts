import { StyleSheet, ViewStyle } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#2C2C44',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#2C2C44',
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    paddingVertical: 0,
    paddingRight: 16,
  },
  focusedContainer: {
    borderWidth: 1,
    borderColor: '#6C63FF',
  },
  errorContainer: {
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 16,
    marginBottom: 8,
    fontFamily: 'Inter-Regular',
  },
  addButton: {
    padding: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  addButtonDisabled: {
    opacity: 0.5,
  },
});
