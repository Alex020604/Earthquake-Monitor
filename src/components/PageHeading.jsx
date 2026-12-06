import Typography from '@mui/material/Typography'

function PageHeading({ title }) {
  return (
    <>
      <title>{`${title} – Earthquake Monitor`}</title>
      <Typography
        variant="h1"
        sx={{ borderLeft: '4px solid', borderColor: 'primary.main', pl: 1.5, mb: 3 }}
      >
        {title}
      </Typography>
    </>
  )
}

export default PageHeading