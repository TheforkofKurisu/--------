import {Easing, interpolate} from "remotion";

export const mapClamped = (
  value: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing: (value: number) => number = Easing.linear,
) =>
  interpolate(value, [...inputRange], [...outputRange], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
