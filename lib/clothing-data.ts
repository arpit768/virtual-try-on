export interface ClothingItem {
  id: number;
  name: string;
  thumbnail: string;
  model: string;
}

// NOTE: These are placeholder models for demonstration. 
// For accurate skinning, models must be specifically designed for the Ready Player Me avatar skeleton.
export const clothingData: ClothingItem[] = [
  {
    id: 1,
    name: 'Cyberpunk Jacket',
    thumbnail: 'https://picsum.photos/id/101/200/200',
    model: 'https://models.readyplayer.me/6460d95f9ae10f45bffb2864.glb?morphTargets=ARKit&textureAtlas=1024',
  },
  {
    id: 2,
    name: 'Sci-Fi Helmet',
    thumbnail: 'https://picsum.photos/id/102/200/200',
    model: 'https://models.readyplayer.me/658046313322ed2f480d01f1.glb?morphTargets=ARKit&textureAtlas=1024',
  },
  {
    id: 3,
    name: 'Casual Outfit',
    thumbnail: 'https://picsum.photos/id/103/200/200',
    model: 'https://models.readyplayer.me/658046413322ed2f480d0205.glb?morphTargets=ARKit&textureAtlas=1024',
  },
    {
    id: 4,
    name: 'VR Glasses',
    thumbnail: 'https://picsum.photos/id/104/200/200',
    model: 'https://models.readyplayer.me/658046563322ed2f480d021d.glb?morphTargets=ARKit&textureAtlas=1024',
  },
];
