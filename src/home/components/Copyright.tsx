import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'

export default function Copyright(props: any) {
    return (
        <Typography variant="body2" color="text.secondary" mt={1} {...props}>
            {' © '}
            <Link href="https://renatoresabala.com/">Renato&nbsp;Resabala&nbsp;</Link>
            {new Date().getFullYear()}
            {'.'}
        </Typography>
    )
}
