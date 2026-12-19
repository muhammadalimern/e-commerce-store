import { Slot } from '@radix-ui/react-slot';
export function Button({asChild=false,variant='primary',className='',...props}) {
 const Element=asChild?Slot:'button';
 return <Element className={`nx-button nx-button-${variant} ${className}`} {...props}/>;
}
