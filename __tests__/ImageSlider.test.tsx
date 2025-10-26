import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {ImageSlider} from '../src/components/ImageSlider';
import {ImageItem} from '../src/types';

describe('ImageSlider Component', () => {
  const mockImages: ImageItem[] = [
    {id: '1', uri: 'https://example.com/image1.jpg', title: 'Image 1'},
    {id: '2', uri: 'https://example.com/image2.jpg', title: 'Image 2'},
    {id: '3', uri: 'https://example.com/image3.jpg', title: 'Image 3'},
  ];

  it('renders correctly with images', () => {
    const {getByText} = render(
      <ImageSlider images={mockImages} onImagePress={() => {}} />,
    );

    expect(getByText('Image Gallery')).toBeTruthy();
    expect(getByText('Image 1')).toBeTruthy();
    expect(getByText('Image 2')).toBeTruthy();
    expect(getByText('Image 3')).toBeTruthy();
  });

  it('calls onImagePress when an image is pressed', () => {
    const mockOnImagePress = jest.fn();
    const {getByText} = render(
      <ImageSlider images={mockImages} onImagePress={mockOnImagePress} />,
    );

    const image = getByText('Image 1');
    fireEvent.press(image);

    expect(mockOnImagePress).toHaveBeenCalledWith(mockImages[0]);
  });

  it('renders all images in the list', () => {
    const {getByText} = render(
      <ImageSlider images={mockImages} onImagePress={() => {}} />,
    );

    mockImages.forEach(image => {
      expect(getByText(image.title)).toBeTruthy();
    });
  });

  it('renders empty list when no images provided', () => {
    const {getByText} = render(
      <ImageSlider images={[]} onImagePress={() => {}} />,
    );

    expect(getByText('Image Gallery')).toBeTruthy();
  });
});


