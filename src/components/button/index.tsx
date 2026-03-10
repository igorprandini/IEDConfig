import * as S from './style';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $secondary?: boolean;
  children: React.ReactNode;
}

export function Button({ $secondary, children, ...props }: ButtonProps) {
  return (
    <S.StyledButton $secondary={$secondary} {...props}>
      {children}
    </S.StyledButton>
  );
}