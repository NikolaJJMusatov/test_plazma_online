import styles from "./Skeleton.module.scss";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <span
      className={[styles.bone, className].filter(Boolean).join(" ")}
      aria-hidden="true"
    />
  );
}
