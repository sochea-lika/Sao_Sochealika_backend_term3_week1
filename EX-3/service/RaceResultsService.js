
import { Duration } from "../model/Duration.js";
import { RaceResult } from "../model/RaceResult.js";
import fs from "fs";


/**
 * This class handles the race results management system.
 */
export class RaceResultsService {
  /**
   * The list of race results.
   * @type {Array<RaceResult>}
   * @private
   */
  _raceResults = [];

  get raceResults() {
    return this._raceResults;
  }

  /**
   * Adds a new race result to the race list.
   * @param {RaceResult} result
   */
  addRaceResult(result) {
    this._raceResults.push(result);
  }

  /**
   * Saves the race results list to a JSON file.
   * @param {string} filePath
   */
  saveToFile(filePath) {
    const data = JSON.stringify(
      this._raceResults.map(r => ({
        participant_id: r.participant_id,
        sport: r.sport,
        time: r.time.totalSeconds
      })),
      null,
      2
    );

    fs.writeFileSync(filePath, data, "utf-8");
  }

  /**
   * Loads the race results list from a JSON file.
   * @param {string} filePath
   * @returns {boolean}
   */
  loadFromFile(filePath) {
    try {
      const data = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(data);

      this._raceResults = parsed.map(item =>
        new RaceResult(
          item.participant_id,
          item.sport,
           new Duration(item.time._totalSeconds)
        )
      );
      return true;
    } catch (error) {
      console.error("Load error:", error.message);
      return false;
    }
  }


  /**
   * Retrieves the race time for a given participant and sport.
   * @param {string} participantId
   * @param {string} sport
   * @returns {Duration|null}
   */
  getTimeForParticipant(participantId, sport) {
    for (const result of this._raceResults) {
      if (
        result.participant_id === participantId &&
        result.sport === sport
      ) {
        return result.time;
      }
    }
    return null;
  }

  /**
   * Computes total time for a participant
   * @param {string} participantId
   * @returns {Duration|null}
   */
  getTotalTimeForParticipant(participantId) {
    let total = Duration.fromMinutesAndSeconds(0, 0);
    let found = false;

    for (const result of this._raceResults) {
      if (result.participant_id === participantId) {
        total = total.plus(result.time);
        found = true;
      }
    }

    return found ? total : null;
  }
}