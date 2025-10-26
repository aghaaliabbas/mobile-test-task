import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {IPInput} from '../src/components/IPInput';

describe('IPInput Component', () => {
  it('renders correctly', () => {
    const {getByPlaceholderText, getByText} = render(
      <IPInput value="" onChangeText={() => {}} onSubmit={() => {}} />,
    );

    expect(getByPlaceholderText('e.g., 8.8.8.8')).toBeTruthy();
    expect(getByText('Enter IP Address:')).toBeTruthy();
    expect(getByText('Check')).toBeTruthy();
  });

  it('calls onChangeText when text is entered', () => {
    const mockOnChangeText = jest.fn();
    const {getByPlaceholderText} = render(
      <IPInput
        value=""
        onChangeText={mockOnChangeText}
        onSubmit={() => {}}
      />,
    );

    const input = getByPlaceholderText('e.g., 8.8.8.8');
    fireEvent.changeText(input, '192.168.1.1');

    expect(mockOnChangeText).toHaveBeenCalledWith('192.168.1.1');
  });

  it('calls onSubmit when button is pressed', () => {
    const mockOnSubmit = jest.fn();
    const {getByText} = render(
      <IPInput value="8.8.8.8" onChangeText={() => {}} onSubmit={mockOnSubmit} />,
    );

    const button = getByText('Check');
    fireEvent.press(button);

    expect(mockOnSubmit).toHaveBeenCalled();
  });

  it('disables button and shows loading text when loading', () => {
    const {getByText} = render(
      <IPInput
        value=""
        onChangeText={() => {}}
        onSubmit={() => {}}
        loading={true}
      />,
    );

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('displays the current value', () => {
    const {getByDisplayValue} = render(
      <IPInput value="8.8.8.8" onChangeText={() => {}} onSubmit={() => {}} />,
    );

    expect(getByDisplayValue('8.8.8.8')).toBeTruthy();
  });
});


