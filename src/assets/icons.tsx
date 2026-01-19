import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

export const WaterIcon = ({ size = 24, color = "#000" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L12.5 2.5C14 4 16 7 16 11C16 14 14 17 12 17C10 17 8 14 8 11C8 7 10 4 11.5 2.5L12 2Z" fill={color} stroke={color} strokeWidth="2"/>
    {/* Pixel effect simulation */}
    <Rect x="11" y="2" width="2" height="2" fill={color} />
    <Rect x="10" y="4" width="4" height="2" fill={color} />
    <Rect x="9" y="6" width="6" height="2" fill={color} />
    <Rect x="8" y="8" width="8" height="6" fill={color} />
    <Rect x="9" y="14" width="6" height="2" fill={color} />
    <Rect x="10" y="16" width="4" height="1" fill={color} />
  </Svg>
);

export const CameraIcon = ({ size = 24, color = "#000" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="2" y="6" width="20" height="14" rx="2" stroke={color} strokeWidth="2" />
    <Circle cx="12" cy="13" r="4" stroke={color} strokeWidth="2" />
    <Rect x="16" y="3" width="4" height="3" fill={color} />
  </Svg>
);

export const BookIcon = ({ size = 24, color = "#000" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 4H20V20H4V4Z" stroke={color} strokeWidth="2" />
    <Path d="M4 4L12 8L20 4" stroke={color} strokeWidth="2" />
    <Path d="M12 8V20" stroke={color} strokeWidth="2" />
  </Svg>
);

export const PlusIcon = ({ size = 24, color = "#000" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 4V20" stroke={color} strokeWidth="2" />
    <Path d="M4 12H20" stroke={color} strokeWidth="2" />
  </Svg>
);

export const LeafPlantIcon = ({ size = 100, color = "#4CAF50" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    {/* Simple pixel art representation */}
    <Rect x="45" y="60" width="10" height="40" fill="#795548" />
    <Rect x="40" y="40" width="20" height="20" fill={color} />
    <Rect x="30" y="30" width="10" height="20" fill={color} />
    <Rect x="60" y="30" width="10" height="20" fill={color} />
    <Rect x="45" y="10" width="10" height="30" fill={color} />
  </Svg>
);

export const FlowerPlantIcon = ({ size = 100, color = "#E91E63" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
     <Rect x="45" y="60" width="10" height="40" fill="#795548" />
     <Rect x="40" y="50" width="20" height="10" fill="#4CAF50" />
     
     {/* Petals */}
     <Rect x="40" y="30" width="20" height="20" fill="#FFC107" />
     <Rect x="40" y="10" width="20" height="20" fill={color} />
     <Rect x="20" y="30" width="20" height="20" fill={color} />
     <Rect x="60" y="30" width="20" height="20" fill={color} />
     <Rect x="40" y="50" width="20" height="20" fill={color} />
  </Svg>
);

export const SucculentPlantIcon = ({ size = 100, color = "#8BC34A" }: { size?: number, color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <Rect x="40" y="70" width="20" height="30" fill="#795548" />
    
    <Rect x="30" y="50" width="40" height="20" fill={color} />
    <Rect x="40" y="30" width="20" height="20" fill={color} />
    <Rect x="20" y="60" width="10" height="10" fill={color} />
    <Rect x="70" y="60" width="10" height="10" fill={color} />
  </Svg>
);
