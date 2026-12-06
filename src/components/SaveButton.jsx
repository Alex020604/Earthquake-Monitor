import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import useSavedEvents from '../hooks/useSavedEvents'

function SaveButton({ earthquake }) {
  const { isSaved, toggleSaved } = useSavedEvents()
  const saved = isSaved(earthquake.id)

  return (
    <Tooltip title={saved ? 'Remove from saved' : 'Save'}>
      <IconButton
        size="small"
        aria-label={`Save ${earthquake.place}`}
        aria-pressed={saved}
        onClick={() => toggleSaved(earthquake)}
        sx={{ color: 'primary.main' }}
      >
        {saved ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  )
}

export default SaveButton